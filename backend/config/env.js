import { config } from "dotenv"
import path from "path"
import { fileURLToPath } from "url"

export const loadEnv = () => {
  // Support both direct backend execution and full project execution
  const __dirname = path.dirname(fileURLToPath(import.meta.url))
  
  // Try root level .env first (when running from project root)
  const rootEnvPath = path.resolve(process.cwd(), ".env")
  const parentEnvPath = path.resolve(process.cwd(), "../.env")
  const backendEnvPath = path.resolve(__dirname, "../../.env")
  
  console.log("Looking for .env file...")
  console.log("Current working directory:", process.cwd())
  console.log("Trying paths:")
  console.log("1. Root:", rootEnvPath)
  console.log("2. Parent:", parentEnvPath)
  console.log("3. Backend relative:", backendEnvPath)
  
  // Try multiple locations
  let result = config({ path: rootEnvPath })
  if (result.error) {
    result = config({ path: parentEnvPath })
    if (result.error) {
      result = config({ path: backendEnvPath })
      if (result.error) {
        console.warn("Warning: No .env file found. Using default environment variables.")
      } else {
        console.log("✓ Loaded .env from backend relative path")
      }
    } else {
      console.log("✓ Loaded .env from parent directory")
    }
  } else {
    console.log("✓ Loaded .env from current directory")
  }
} 