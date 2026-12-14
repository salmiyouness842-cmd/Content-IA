import { createApplication, loadLocalEnvironment } from "./api.mjs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export { createApplication };

if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  loadLocalEnvironment();
  let application;
  try {
    application = createApplication();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }

  if (application) {
    const port = Math.max(1, Math.min(65535, Number(process.env.PORT || 4173)));
    application.listen(port, application.configuration.host, () => {
      console.info(`Content IA ready at http://localhost:${port}`);
      console.info(`Storage: ${application.configuration.dataDir}`);
      console.info(`AI provider: ${application.configuration.aiProvider} (API keys remain on this server)`);
      console.info("Network access is blocked until Microsoft Entra ID authentication and HTTPS are configured.");
    });
  }
}
