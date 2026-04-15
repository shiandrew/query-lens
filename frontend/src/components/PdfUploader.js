import React from "react";
import axios from "axios";
import { InboxOutlined } from "@ant-design/icons";
import { message, Upload } from "antd";

const { Dragger } = Upload;

const DOMAIN = process.env.REACT_APP_DOMAIN || "http://localhost:5001";

const uploadToBackend = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  try {
    const response = await axios.post(`${DOMAIN}/upload`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  } catch (error) {
    console.log("error", error);
    return null;
  }
};

const attributes = {
  name: "file",
  multiple: true,
  customRequest: async ({ file, onSuccess, onError }) => {
    const response = await uploadToBackend(file);
    if (response && response.status === 200) {
      onSuccess(response.data);
    } else {
      onError("upload failed");
    }
  },
  onChange(info) {
    const { status } = info.file;
    if (status !== "uploading") {
      console.log();
    }
    if (status === "done") {
      message.success("file uploaded successfully");
    } else if (status === "error") {
      message.error("file upload failed");
    }
  },
  onDrop(e) {
    console.log("e", e);
  },
};

const PdfUploader = () => {
  return (
    <Dragger {...attributes}>
      <p className="ant-upload-drag-icon">
        <InboxOutlined />
      </p>

      <p className="ant-upload-text">
        click or drag file to this area to uplaod
      </p>
    </Dragger>
  );
};

export default PdfUploader;
