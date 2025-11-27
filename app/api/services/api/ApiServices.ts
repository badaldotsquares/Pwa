import Router from "next/router";
import { HeaderType, ApiResponse } from "@/types/api";


const GetApiCall = async <T = any>(
  url: string,
  header: HeaderType
): Promise<T | null> => {
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: header,
    });

    if (response.status === 401) {
      Router.push("/");
      return null;
    }

    return await response.json();
  } catch (error: any) {
    console.log("Unable to get data on GET: ", error?.message);
    return null;
  }
};

const PostApiCall = async <T = any>(
  url: string,
  payLoad: any,
  header: HeaderType
): Promise<T | null> => {
  try {
    const options: RequestInit = {
      method: "POST",
    };

    if (header && Object.keys(header).length > 0) {
      options.headers = header;
    }

    if (payLoad) {
      options.body = payLoad;
    }

    const response = await fetch(url, options);

    if (response.status === 401) {
      Router.push("/");
      return null;
    }

    return await response.json();
  } catch (error: any) {
    console.error("Unable to get data on POST: ", error?.message);
    return null;
  }
};

const PutApiCall = async <T = any>(
  url: string,
  payLoad: any,
  header: HeaderType
): Promise<T | null> => {
  try {
    const options: RequestInit = {
      method: "PUT",
    };

    if (header && Object.keys(header).length > 0) {
      options.headers = header;
    }

    if (payLoad) {
      options.body = payLoad;
    }

    const response = await fetch(url, options);

    if (response.status === 401) {
      Router.push("/");
      return null;
    }

    return await response.json();
  } catch (error: any) {
    console.error("Unable to get data on PUT: ", error?.message);
    return null;
  }
};

const DeleteApiCall = async <T = any>(
  url: string,
  header: HeaderType = {},
  body: any = null
): Promise<T | null> => {
  try {
    const options: RequestInit & { headers: HeaderType } = {
      method: "DELETE",
      headers: header,
    };

    if (body) {
      if (body instanceof FormData) {
        options.body = body;

        if ("Content-Type" in options.headers) {
          delete options.headers["Content-Type"];
        }
      } else {
        options.body = JSON.stringify(body);
        options.headers["Content-Type"] = "application/json";
      }
    }

    const response = await fetch(url, options);

    if (response.status === 401) {
      Router.push("/");
      return null;
    }

    return await response.json();
  } catch (error: any) {
    console.error("Unable to delete data: ", error?.message);
    return null;
  }
};

export default {
  GetApiCall,
  PostApiCall,
  DeleteApiCall,
  PutApiCall,
};
