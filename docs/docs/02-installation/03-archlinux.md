# Arch Linux

## Installation

> [rndev on AUR](https://aur.archlinux.org/packages/rndev) is not maintained by the rndev official.

1. Install rndev

    ```shell
    paru -S rndev
    ```

2. (**Optional**) Install optional dependencies

    ```shell
    # rndev-cli: rndev cli tool
    paru -S rndev-cli

    # ollama: for automatic tagging
    sudo pacman -S ollama

    # yt-dlp: for download video
    sudo pacman -S yt-dlp
    ```

    You can use Open-AI instead of `ollama`. If you use `ollama`, you need to download the ollama model. Please refer to: [https://ollama.com/library](https://ollama.com/library).

3. Set up

    Environment variables can be set in `/etc/rndev/rndev.env` according to [configuration page](../configuration/environment-variables). **The environment variables that are not specified in `/etc/rndev/rndev.env` need to be added by yourself.**

4. Enable service

    ```shell
    sudo systemctl enable --now rndev.target
    ```

    Then visit `http://localhost:3000` and you should be greated with the sign in page.

## Services and Ports

`rndev.target` include 3 services: `rndev-web.service`, `rndev-works.service`, `rndev-browser.service`.

- `rndev-web.service`: Provide rndev webui service, uses `3000` port by default.

- `rndev-workers.service`: Provide rndev workers service, no port.

- `rndev-browser.service`: Provide browser headless service, uses `9222` port by default.

Now `rndev` depends on `meilisearch`, and `rndev-workers.service` wants `meilisearch.service`, starting `rndev.target` will start `meilisearch.service` at the same time.

## How to Migrate from Hoarder to rndev

The PKGBUILD has been fully updated to replace all references to `hoarder` with `rndev`. If you want to preserve your existing `hoarder` data during the upgrade, please follow the steps below:

**1. Stop the old services**

```shell
sudo systemctl stop hoarder-web.service hoarder-worker.service hoarder-browser.service
sudo systemctl disable --now hoarder.target
```

**2. Uninstall Hoarder**  
After uninstalling, you can manually remove the old `hoarder` user and group if needed.
```shell
paru -R hoarder
```

**3. Rename the old data directory**
```shell
sudo mv /var/lib/hoarder /var/lib/rndev
```

**4. Install rndev**
```shell
paru -S rndev
```

**5. Fix ownership of the data directory**
```shell
sudo chown -R rndev:rndev /var/lib/rndev
```

**6. Set rndev**  
Edit `/etc/rndev/rndev.env` according to [configuration page](../configuration/environment-variables). **The environment variables that are not specified in `/etc/rndev/rndev.env` need to be added by yourself.**

Or you can copy old hoarder env file to rndev:
```shell
sudo cp -f /etc/hoarder/hoarder.env /etc/rndev/rndev.env
```

**7. Start rndev**
```shell
sudo systemctl enable --now rndev.target
```
