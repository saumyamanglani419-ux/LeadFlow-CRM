export const setupResponseInterceptor = (api) => {
  api.interceptors.response.use(
    (response) => {
      return response;
    },

    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");

        window.location.href = "/auth/login";
      }

      return Promise.reject(error);
    }
  );
};