import { corsair } from "./corsair";
import "dotenv/config"
const main = async() => {
  const res = await corsair.withTenant('harshdotexe').gmail.api.threads.list({})
  console.log(res)
}

main()