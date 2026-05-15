import api from "../../interceptors/api"

export const UpdatePasswordService = async ({ codeVerification, newPassword }) => {
  const response = await api.post("/update-password", { codeVerification, newPassword })
  return response.data
}