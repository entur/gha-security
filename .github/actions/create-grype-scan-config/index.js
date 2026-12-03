const fs = require('fs');
const path = require('path');

const DEFAULT_CONFIG = `ignore:
  - fix-state: not-fixed
  - fix-state: wont-fix
`;

const CANDIDATES = [".grype.yaml", ".grype.yml", ".grype/config.yaml", ".grype/config.yml"];

const isFile = (filePath) => {
    try {
        return fs.statSync(filePath).isFile();
    } catch {
        return false;
    }
};

const tryWrite = (core, filePath) => {
    try {
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, DEFAULT_CONFIG);
        return true;
    } catch (error) {
        core.warning(`Could not write Grype config to '${filePath}': ${error.message}`);
        return false;
    }
};

module.exports = async ({ core }) => {
    const existing = CANDIDATES.find(isFile);

    if (existing && process.env.OVERRIDE_CONFIG !== "true") {
        core.info(`Keeping existing Grype config '${existing}'`);
        return;
    }

    if (existing) {
        if (!tryWrite(core, existing)) {
            core.warning("No Grype config written, Grype will run with default settings");
        }
        return;
    }

    if (tryWrite(core, ".grype.yaml")) {
        return;
    }

    if (tryWrite(core, ".grype/config.yaml")) {
        return;
    }

    core.warning("No Grype config written, Grype will run with default settings");
};

module.exports.DEFAULT_CONFIG = DEFAULT_CONFIG;
