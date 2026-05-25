import axios from "@/lib/axios";
import { GetAllQueriesResponse } from "@/lib/types";

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
// const API_BASE_URL = "https://api.vipulmotors.com/api";
const API_BASE_URL = "https://vipulmotors.com/api";

export const getAllQueries = async (): Promise<GetAllQueriesResponse> => {
  const response = await axios.get(`${API_BASE_URL}/queries`);
  return response.data; // this is a single object, not an array
};
