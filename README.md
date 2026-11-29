# webt

Open a web page in its own window from the terminal. Built with `deno desktop`
(experimental) and the system webview.

## Requirements

- Deno 2.9 or newer (`deno upgrade`)
- macOS: nothing else. Windows: WebView2 runtime. Linux: WebKitGTK 4.1.

## Build

    deno task test
    deno task build

## Install and run

Linux (keep `webt` and `webt.so` together):

    mkdir -p ~/.local/share ~/.local/bin
    cp -r dist/webt ~/.local/share/webt
    ln -s ~/.local/share/webt/webt ~/.local/bin/webt

macOS (a small wrapper keeps the .app bundle intact):

    mkdir -p ~/.local/bin ~/Applications
    cp -R dist/webt.app ~/Applications/
    printf '#!/bin/sh\nexec "$HOME/Applications/webt.app/Contents/MacOS/webt" "$@"\n' > ~/.local/bin/webt
    chmod +x ~/.local/bin/webt

Windows (PowerShell): add the `dist\webt` folder to your PATH.

Make sure `~/.local/bin` is on your PATH. Then:

    webt deno.com
    webt localhost:3000
    webt "https://duckduckgo.com/?q=deno&ia=web"

The terminal stays attached until you close the window. On macOS/Linux, append
`&` to get the prompt back.
