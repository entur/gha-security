const { DEFAULT_CONFIG } = require('../actions/create-grype-scan-config/index.js');

module.exports = ({ core }) => {
    const fs = require('fs');

    const filePath = process.env.GRYPE_FILE_PATH;
    const existingConfig = process.env.EXISTING_CONFIG ?? "";
    const expected = process.env.EXPECTED; // "created" | "overridden" | "unchanged" | "none"
    const unexpectedFile = process.env.UNEXPECTED_FILE_PATH;

    if (expected === "none") {
        return;
    }

    if (!fs.existsSync(filePath)) {
        core.setFailed(`Found no file at path ${filePath}`);
        return;
    }

    if (unexpectedFile && fs.existsSync(unexpectedFile)) {
        core.setFailed(`File ${unexpectedFile} should not exist`);
        return;
    }

    const actualConfig = fs.readFileSync(filePath, 'utf-8');
    const expectedConfig = expected === "unchanged" ? existingConfig : DEFAULT_CONFIG;

    if (!["created", "overridden", "unchanged"].includes(expected)) {
        core.setFailed(`Unknown EXPECTED value: ${expected}`);
        return;
    }

    if (actualConfig !== expectedConfig) {
        core.setFailed(
            `Config in ${filePath} was not ${expected}.\nExpected:\n${JSON.stringify(expectedConfig)}\nGot:\n${JSON.stringify(actualConfig)}`
        );
    }
};
