# What goes round a maker's app, where its own was not kept

`onyx_picco.bin` is the first 0x17000 bytes of a BOOX Picco's memory, for "Go back to its maker's
software" (`src/core/stock.js`). Nothing in it is BOOX's:

- 0x0: a bootloader built from ESP-IDF 5.5.6 (Apache 2.0) for an ESP32-S3: DIO, 80 MHz, 16 MB
- 0x8000: the partition table BOOX's app expects, made from CrossPoint's `partitions_picco.csv`
- 0x15000: the boot choice (otadata), the app's slot
