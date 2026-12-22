# Display drivers

The board manifest names a display, and `lib/sys/display/display_manager.py` picks the driver from it.

## Supported displays

| Interface | Driver | Display | Resolution | IC |
|-----------|--------|---------|------------|------|
| QSPI | `spd2010.py` | Round LCD | 412×412 | SPD2010 |
| QSPI | `co5300.py` | AMOLED | 466×466 and 280×456, by board | CO5300 |
| QSPI | `st77922.py` | LCD | 320×480 | ST77922 |
| SPI | `st77xx.py` | LCD | 240×320 | ST7789 |
| EPD | `epd_freeink.py` | E-paper, through the firmware's `freeink` module | 800×480 | SSD1677, UC8279 and others |
| EPD | `epd_uc8279.py` | E-paper | 800×480 | UC8279 |
| EPD | `epd_3in97.py`, `epd_3in97_lvgl.py` | 3.97" e-paper | 800×480 | SSD1677 |

The manifest's `devices.display.interface` chooses the path: `qspi`, `spi` or `epd`, and `spi` when it names none. Its `driver` field chooses within it:

- **QSPI**: `co5300`, `st77922`, or `spd2010` by default.
- **EPD**: `freeink`, `epd_uc8279`, or the SSD1677 driver by default.

`freeink` needs a firmware built with the `freeink` module, which `ESP32_S3_16_INK` is. The manifest's `freeink_board` names the board's profile in it: `xteink_x4_pro`, `picco` or `ws397`. The X4 Classic's profile, `xteink_x4_classic`, is only in `ESP32_S3_16_INK_X4C`, which is built locally, not in CI. FreeInk sets up the panel's bus and pins itself. An e-paper board's frontlight, in `devices.frontlight`, is driven by PWM or an LM3630A, in `frontlight.py`.

## Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        display_manager.py                        │
│   init_display() reads the board manifest, then                  │
│   qspi -> spd2010, co5300 or st77922                             │
│   spi  -> st77xx                                                 │
│   epd  -> epd_freeink, epd_uc8279 or epd_3in97_lvgl              │
├──────────────────────────────┬───────────┬───────────────────────┤
│ spd2010 · co5300 · st77922   │ st77xx    │ uc8279 · 3in97_lvgl   │ epd_freeink
├──────────────────────────────┼───────────┼───────────────────────┤
│ qspi_lcd.Bus (C module)      │machine.SPI│ machine.SPI           │ freeink (C)
├──────────────────────────────┴───────────┴───────────────────────┤
│                       ESP-IDF SPI driver                         │
└──────────────────────────────────────────────────────────────────┘
```

## Boot Sequence

`boot.py` calls `init_display()` on any board whose manifest has a display. For a QSPI or SPI display, `init_display()`:

1. Reads the manifest with `board.device("display")` to get the interface.
2. Resets the panel through the I2C GPIO expander, if it's wired that way (QSPI).
3. Creates the QSPI or SPI bus with the manifest's pins.
4. Runs the driver's register init sequence.
5. Clears the screen to black before turning the display on, to avoid a flash.
6. Draws the boot logo in the centre, the largest that fits: `splash224.bin` (224×224) where it fills at most 85% of the panel's short side, otherwise `splash.bin` (128×128). On a board that is a product, the product's logo comes first, from its App's folder `/lib/ext/<product>/` or the board's ROMFS (`/rom/`), and it may be a full-screen `splash440.bin` (440×440) where the panel is that big.
7. Turns the display on and sets the brightness.

For e-paper, `init_display()` powers the panel through the AXP2101 on boards whose PMU is one, then starts the driver and the frontlight. FreeInk's driver draws no LVGL; the others create the SPI bus and an LVGL backend. The panel keeps the picture it had.

```python
from lib.sys.display.display_manager import init_display
lcd = init_display(brightness=80)
```

`init_display()` returns the existing instance if it has already run. `get_display()` returns it later, or `None` before init.

## QSPI Command Encoding

The SPD2010 and CO5300 use a 32-bit QSPI command format. Due to ESP-IDF's byte reversal
in the SPI peripheral, commands must be pre-encoded:

```python
# On wire: PREFIX, 0x00, CMD, 0x00
# Encoding: (cmd << 8) | (prefix << 24)
def _qspi_cmd(cmd):
    return (cmd << 8) | (0x02 << 24)    # 0x02 = write command

def _qspi_color_cmd(cmd):
    return (cmd << 8) | (0x32 << 24)    # 0x32 = write color data
```

## DMA and Buffer Sizing

For QSPI displays with PSRAM-backed LVGL draw buffers:

- **Bounce buffer**: pre-allocated in internal SRAM by the `qspi_lcd` C module (`BOUNCE_BUF_SIZE`). It sets the largest single DMA transfer.
- **Draw buffer factor**: `factor=32` splits the screen into chunks that fit in the bounce buffer. On a 412×412 panel a chunk is `412 × (412/32) × 2`, about 11 KB.
- **Double buffering**: off, to save PSRAM.

## Custom Fonts (TinyTTF)

The build enables [TinyTTF](https://docs.lvgl.io/master/details/libs/tiny_ttf.html)
for runtime `.ttf` font loading:

```python
import lvgl as lv
import fs_driver

# Register MicroPython FS bridge (once)
fs_drv = lv.fs_drv_t()
fs_driver.fs_register(fs_drv, 'S')

# Load any TTF at any size
font = lv.tiny_ttf_create_file('S:/lib/fonts/MyFont.ttf', 48)
label.set_style_text_font(font, 0)
```

Built-in Montserrat sizes: 14, 16, 20, 24, 28, 32, 36, 48.

## Using from Scripts

LVGL scripts should **not** reinitialize the display. Use the boot-initialized
driver and just create widgets:

```python
import lvgl as lv

scr = lv.obj()
scr.set_style_bg_color(lv.color_hex(0x000000), 0)

label = lv.label(scr)
label.set_text("Hello World")
label.set_style_text_color(lv.color_hex(0xFFFFFF), 0)
label.set_style_text_font(lv.font_montserrat_36, 0)
label.align(lv.ALIGN.CENTER, 0, 0)

lv.screen_load(scr)
```

On a board with FreeInk's driver there's no LVGL. Draw into the panel's frame from `get_display().frame()` and show it with `show()`.

## File layout

```
lib/sys/display/
├── display_manager.py   # Init from the manifest, splash, singleton
├── spd2010.py           # SPD2010 QSPI LCD driver
├── co5300.py            # CO5300 QSPI AMOLED driver
├── st77922.py           # ST77922 QSPI LCD driver
├── st77xx.py            # ST7789 SPI LCD driver
├── epd_freeink.py       # E-paper through the firmware's freeink module, no LVGL
├── epd_uc8279.py        # UC8279 e-paper driver, with LVGL
├── epd_3in97.py         # 3.97" e-paper driver (SSD1677)
├── epd_3in97_lvgl.py    # LVGL backend for the SSD1677 e-paper display
├── frontlight.py        # E-paper frontlight, PWM or LM3630A
├── lv_utils.py          # LVGL event loop helper
├── splash.bin           # 128×128 RGB565 boot logo
└── splash224.bin        # 224×224 RGB565 boot logo
```
