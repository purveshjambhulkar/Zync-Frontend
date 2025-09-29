import React, { useState } from "react";
import {
  Box,
  Modal,
  Typography,
  TextField,
  Button,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { GoFileMedia } from "react-icons/go";
import { FaVideo } from "react-icons/fa";
import { uploadtoCloudinary } from "../../utils/uploadToCloud";
import { useSelector } from "react-redux";
import axiosPrivate from "../../api/axiosPrivate";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: ".6rem",
  outline: "none",
  display: "flex",
  flexDirection: "column",
  gap: 2,
};

const CreatePostModal = ({ handleClose, open }) => {

  const token = useSelector((state) => state.auth.token);


  const [postText, setPostText] = useState("");
  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsUploading(true);

    try {
      // Upload image/video first
      const imageUrl = image ? await uploadtoCloudinary(image, "image") : null;
      const videoUrl = video ? await uploadtoCloudinary(video, "video") : null;

      // Build post payload matching backend
      const postPayload = {
        caption: postText,
        image: imageUrl,
        video: videoUrl,
      };

      // Call backend API
      const { data } = await axiosPrivate.post("/posts", postPayload);

      console.log("Post saved in DB:", data);

      // Reset modal state
      setPostText("");
      setImage(null);
      setVideo(null);

      handleClose(); // Close modal
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to create post. Try again!");
    } finally {
      setIsUploading(false);
    }
  };


  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style} component="form" onSubmit={handleSubmit}>
        <Typography variant="h6" component="h2">
          Create Post
        </Typography>

        <TextField
          multiline
          minRows={3}
          placeholder="What's on your mind?"
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
          variant="outlined"
          fullWidth
          disabled={isUploading} // disable typing while uploading
        />

        <Box display="flex" gap={1}>
          <IconButton color="primary" component="label" disabled={isUploading}>
            <GoFileMedia size={24} />
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />
          </IconButton>

          <IconButton
            color="secondary"
            component="label"
            disabled={isUploading}
          >
            <FaVideo size={24} />
            <input
              type="file"
              accept="video/*"
              hidden
              onChange={(e) => setVideo(e.target.files[0])}
            />
          </IconButton>
        </Box>

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          disabled={(!postText && !image && !video) || isUploading}
          startIcon={isUploading ? <CircularProgress size={20} /> : null}
        >
          {isUploading ? "Uploading..." : "Post"}
        </Button>
      </Box>
    </Modal>
  );
};

export default CreatePostModal;
