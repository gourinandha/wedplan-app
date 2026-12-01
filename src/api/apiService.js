import axiosInstance from './axiosInstance';

const apiService = async (httpMethod, url, reqBody = {}) => {
  try {
    const response = await axiosInstance({
      method: httpMethod,
      url,
      data: reqBody
    });

    return response.data;
  } catch (error) {
    console.error('API error:', error);
    throw error;
  }
};

export default apiService;