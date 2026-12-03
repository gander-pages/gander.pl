---
archived: "A workaround for a boot problem specific to an old system."
lastUpdated: 2023-04-11T01:08:30+02:00
title: Scanning for btrfs file systems
topic: linux
tags: [linux, ubuntu]
---

It's not _"BTRFS scanning"_ hangs up system loading. After removing `btrfs-tools`, system still hanging here for few seconds. Sometimes new info appears: _"Begin: Running /scripts/local-premount"_.

Solution:

*   open `/etc/initramfs-tools/conf.d/resume`
*   replace `RESUME=UUID=xxx` with `RESUME=none`
*   run `sudo update-initramfs -u`
*   reboot your system

Related: [https://askubuntu.com/a/1034952](https://askubuntu.com/a/1034952)
