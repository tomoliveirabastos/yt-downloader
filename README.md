# yt-downloader

Requisitos: `ffmpeg` e `yt-dlp` instalados e disponíveis no `PATH`.

Para baixar usando uma sessão autenticada do navegador:

```sh
npx tsx index.ts --execute-download --cookies-from-browser chrome
```

Substitua `chrome` por um navegador compatível com `yt-dlp` (`firefox`, `safari`, entre outros). Para um perfil específico, use o formato aceito por `yt-dlp`, por exemplo `chrome:Profile 1`. Feche o navegador antes de executar se o acesso aos cookies estiver bloqueado.

Como alternativa, exporte os cookies do YouTube em formato Netscape e informe o arquivo:

```sh
npx tsx index.ts --execute-download --cookies ./cookies.txt
```

Mantenha o arquivo de cookies privado, não o envie nem o versione; ele pode permitir acesso à sua conta. Os dois métodos de autenticação não podem ser usados ao mesmo tempo. Em Docker, o navegador local não está disponível dentro do container: use um arquivo de cookies e disponibilize-o no container em um caminho apropriado.