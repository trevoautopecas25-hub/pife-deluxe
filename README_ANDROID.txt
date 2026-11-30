PIFE DELUXE - PREPARAÇÃO PARA APK ANDROID
========================================

Este pacote prepara o projeto para gerar o APK. O APK final precisa ser compilado
no computador com Android Studio e Android SDK; este ZIP ainda não é um APK.

1) Instale Node.js 22 LTS e Android Studio. No Android Studio, abra SDK Manager
e instale uma plataforma Android e os Android SDK Build-Tools.

2) Extraia o ZIP em uma pasta simples, por exemplo C:\PifeDeluxeAndroid.
Abra CMD dentro dela e execute:

  npm install
  npx cap add android
  npx cap sync android
  npx cap open android

Se android/ já existir, pule o comando 'npx cap add android'.

3) No Android Studio, aguarde a sincronização do Gradle. Depois escolha:
Build > Build Bundle(s) / APK(s) > Build APK(s).
O APK debug normalmente estará em:
android\app\build\outputs\apk\debug\app-debug.apk
Copie para o Android e instale. Talvez seja necessário autorizar a instalação
por essa fonte nas configurações do aparelho.

4) IA e torneios locais rodam no aparelho. Para partidas online, o servidor
Node.js precisa estar publicado na internet com HTTPS. Configure a URL em
www\mobile-config.js, por exemplo:
window.PIFE_SERVER_URL = 'https://seu-dominio.com';
Depois execute 'npx cap sync android' e gere o APK novamente. Não use localhost
como endereço do servidor no APK: no celular, localhost é o próprio celular.

Identificador inicial: br.com.pifedeluxe.app
Documentação: https://capacitorjs.com/docs/getting-started
https://capacitorjs.com/docs/android
