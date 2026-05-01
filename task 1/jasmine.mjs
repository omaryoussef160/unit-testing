export default {
  spec_dir: "spec",
  spec_files: [
    "**/*[sS]pec.js"//glob
  ],
  helpers: [
    "helpers/**/*.?(m)js"
  ],
  env: {
    stopSpecOnExpectationFailure: false,
    random: false,
    forbidDuplicateNames: true
  }
}
