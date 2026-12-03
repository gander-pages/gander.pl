---
archived: "Instrukcja dla CUDA 10.2 i Linux Mint 19.3."
lastUpdated: 2023-04-11T01:08:30+02:00
title: FFmpeg z akceleracją NVIDIA
topic: linux
tags: [ffmpeg, nvidia, hardware acceleration]
---

## Korzystanie z akceleracji sprzętowej NVIDIA w FFmpeg/libav wymaga wykonania następujących kroków

1. Pobierz i zainstaluj zgodny sterownik ze [strony internetowej NVIDIA](https://www.nvidia.com/drivers)
2. Pobierz i zainstaluj `ffnvcodec`:
```bash
        git clone https://git.videolan.org/git/ffmpeg/nv-codec-headers.git
        cd nv-codec-headers && sudo make install && cd -
```
3. Pobierz i zainstaluj CUDA Toolkit [CUDA toolkit](https://developer.nvidia.com/cuda-toolkit)
#### Dla **Linux Mint 19.3**:
```bash
wget https://developer.download.nvidia.com/compute/cuda/repos/ubuntu1804/x86_64/cuda-ubuntu1804.pin
sudo mv cuda-ubuntu1804.pin /etc/apt/preferences.d/cuda-repository-pin-600
sudo apt-key adv --fetch-keys https://developer.download.nvidia.com/compute/cuda/repos/ubuntu1804/x86_64/7fa2af80.pub
sudo add-apt-repository "deb https://developer.download.nvidia.com/compute/cuda/repos/ubuntu1804/x86_64/ /"
sudo apt-get update
sudo apt-get -y install cuda
```
4. Upewnij się, że `PATH` zawiera katalog bin, w którym zainstalowano Toolkit
```bash
export PATH=/usr/local/cuda-10.2/bin${PATH:+:${PATH}}
```
5. Zainstaluj `sudo apt install nasm yasm`
6. Pobierz najnowszy kod źródłowy [FFmpeg](https://www.ffmpeg.org/) lub [libav](https://www.libav.org/), klonując odpowiednie repozytoria GIT
    + FFmpeg: [https://git.ffmpeg.org/ffmpeg.git](https://git.ffmpeg.org/ffmpeg.git)
    + Libav: [https://github.com/libav/libav](https://github.com/libav/libav)
7. Użyj następującego polecenia configure (podaj w nim poprawną ścieżkę do bibliotek CUDA)
```bash
./configure --enable-cuda-nvcc --enable-cuvid --enable-nvenc --enable-nonfree --enable-libnpp --extra-cflags=-I/usr/local/cuda/include --extra-ldflags=-L/usr/local/cuda/lib64
```
8. Skompiluj za pomocą następującego polecenia:
```bash
make -j $(nproc)
```
9. Zainstaluj
```bash
sudo make install
```

### Źródła:

*   [https://developer.nvidia.com/ffmpeg](https://developer.nvidia.com/ffmpeg)
*   [https://docs.nvidia.com/cuda/cuda-installation-guide-linux/](https://docs.nvidia.com/cuda/cuda-installation-guide-linux/)
