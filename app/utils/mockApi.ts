export const fakeLoginAPI = async (
  values: { email: string; password: string }
): Promise<any> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const { email, password } = values;

      if (email === "test@gmail.com" && password === "Test@123") {
        resolve({
          status: 200,
          data: {
            message: "Login Successful",
            token: "dummy_jwt_token_12345",
          },
        });
      } else {
        reject({
          status: 401,
          data: {
            message: "Invalid Email or Password",
          },
        });
      }
    }, 1200);
  });
};


type SignupValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type SignupResponse = {
  status: number;
  data: {
    message: string;
    user: {
      id: number;
      name: string;
      email: string;
    };
  };
};

export const fakeSignupAPI = (values: SignupValues): Promise<SignupResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      if (
        !values.name ||
        !values.email ||
        !values.password ||
        !values.confirmPassword
      ) {
        return reject(new Error("All fields are required"));
      }

      if (values.password !== values.confirmPassword) {
        return reject(new Error("Passwords do not match"));
      }

      resolve({
        status: 201,
        data: {
          message: "Signup successful!",
          user: {
            id: Date.now(),
            name: values.name,
            email: values.email,
          },
        },
      });

    }, 1200);
  });
};
