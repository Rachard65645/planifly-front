import api from "../../interceptors/api"

export const VerifyAccountService = async (email) => {
  const response = await api.post("/verify-account", { email })
  return response.data
}