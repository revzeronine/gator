import { readConfig, setUser } from "./config";

function main() {
  setUser("Lane");
  console.log(readConfig());
}

main();