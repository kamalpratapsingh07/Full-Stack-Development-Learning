import { useEffect, useState, useRef, useCallback } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Folder, File } from "lucide-react";
import Header from "./Components/Header";

const BASE_URL = "http://localhost:4000";

function DirectoryView() {

  // Refs
  const fileInputRef = useRef(null);

  // States
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadingFilename, setUploadingFilename] = useState("");

  const [directoriesList, setDirectoriesList] = useState([]);
  const [filesList, setFilesList] = useState([]);

  const [progress, setProgress] = useState(0);

  const [newFilename, setNewFilename] = useState("");
  const [newDirname, setNewDirname] = useState("");

  const [editingItem, setEditingItem] = useState(null);

  const navigate = useNavigate();
  const { dirId } = useParams();


  // Fetch Directory Items
  const getDirectoryItems = useCallback(async () => {

    try {

      const response = await fetch(
        `${BASE_URL}/directory/${dirId || ""}`,
        {
          credentials: "include",
        }
      );

      if (response.status === 401) {
        navigate("/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to fetch directory");
      }

      const data = await response.json();

      setDirectoriesList(data.directories);
      setFilesList(data.files);

    } catch (error) {

      console.error("Directory fetching error:", error);

    }

  }, [dirId, navigate]);


  useEffect(() => {
    getDirectoryItems();
  }, [getDirectoryItems]);


  // Upload File
  function uploadFile(e) {

    const file = e.target.files[0];

    if (!file) return;

    const xhr = new XMLHttpRequest();

    setIsUploading(true);
    setUploadingFilename(file.name);
    setProgress(0);

    xhr.open(
      "POST",
      `${BASE_URL}/file/${dirId || ""}`,
      true
    );

    xhr.withCredentials = true;

    xhr.setRequestHeader("filename", file.name);

    // Upload Progress
    xhr.upload.addEventListener("progress", (e) => {

      if (e.lengthComputable) {

        const totalProgress = (e.loaded / e.total) * 100;

        setProgress(totalProgress);

      }

    });

    // Upload Completed
    xhr.addEventListener("load", () => {

      if (xhr.status === 401) {

        navigate("/login");

      } else if (xhr.status >= 200 && xhr.status < 300) {

        getDirectoryItems();

      } else {

        console.error("Upload failed:", xhr.response);

      }

      setIsUploading(false);
      setProgress(0);
      setUploadingFilename("");

    });

    // Upload Error
    xhr.addEventListener("error", () => {

      console.error("File upload failed");

      setIsUploading(false);
      setProgress(0);
      setUploadingFilename("");

    });

    xhr.send(file);

    // Reset file input
    e.target.value = "";

  }


  // Delete File
  async function handleDelete(fileId) {

    const response = await fetch(
      `${BASE_URL}/file/${fileId}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );

    if (response.status === 401) {
      navigate("/login");
      return;
    }

    const data = await response.text();

    console.log(data);

    getDirectoryItems();

  }


  // Delete Directory
  async function handleDeleteDir(directoryId) {

    const response = await fetch(
      `${BASE_URL}/directory/${directoryId}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );

    if (response.status === 401) {
      navigate("/login");
      return;
    }

    const data = await response.json();

    console.log(data);

    getDirectoryItems();

  }


  // Start Renaming
  function renameFile(name, id, type) {

    setNewFilename(name);

    setEditingItem({
      id,
      type,
    });

  }


  // Save Renamed File
  async function saveFilename(fileId) {

    const response = await fetch(
      `${BASE_URL}/file/${fileId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          newFilename,
        }),
        credentials: "include",
      }
    );

    if (response.status === 401) {
      navigate("/login");
      return;
    }

    const data = await response.text();

    console.log(data);

    setNewFilename("");
    setEditingItem(null);

    getDirectoryItems();

  }


  // Save Renamed Directory
  async function saveDir(directoryId) {

    const response = await fetch(
      `${BASE_URL}/directory/${directoryId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          newDirName: newFilename,
        }),
        credentials: "include",
      }
    );

    if (response.status === 401) {
      navigate("/login");
      return;
    }

    const data = await response.text();

    console.log(data);

    setNewFilename("");
    setEditingItem(null);

    getDirectoryItems();

  }


  // Create Directory
  async function handleCreateDirectory(e) {

    e.preventDefault();

    if (!newDirname.trim()) return;

    const response = await fetch(
      `${BASE_URL}/directory/${dirId || ""}`,
      {
        method: "POST",
        headers: {
          dirname: newDirname.trim(),
        },
        credentials: "include",
      }
    );

    if (response.status === 401) {
      navigate("/login");
      return;
    }

    if (!response.ok) {
      console.error("Failed to create directory");
      return;
    }

    const data = await response.json();

    console.log(data);

    setNewDirname("");
    setShowCreateFolder(false);

    getDirectoryItems();

  }


  // UI
  return (

    <div className="main-container">

      {/* Left Image Container */}
      <div className="image-container"></div>


      {/* Right File Manager Container */}
      <div className="file-manager">


        {/* Header */}
        <Header
          onCreateFolder={() =>
            setShowCreateFolder(prev => !prev)
          }

          onUpload={() =>
            fileInputRef.current?.click()
          }
        />


        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={uploadFile}
          style={{ display: "none" }}
        />


        {/* Create Folder Form */}
        {showCreateFolder && (

          <form
            onSubmit={handleCreateDirectory}
            className="create-folder-form"
          >

            <input
              type="text"
              value={newDirname}
              onChange={(e) =>
                setNewDirname(e.target.value)
              }
              placeholder="Enter folder name"
              autoFocus
            />

            <button type="submit">
              Create
            </button>

            <button
              type="button"
              onClick={() => setShowCreateFolder(false)}
            >
              Cancel
            </button>

          </form>

        )}


        {/* Upload Progress */}
        {isUploading && (

          <div className="upload-container">

            <p>
              Uploading: {uploadingFilename}
            </p>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

            <span>
              {Number(progress).toFixed(0)}%
            </span>

          </div>

        )}


        {/* Rename Input */}
        {editingItem && (

          <div className="rename-container">

            <input
              type="text"
              value={newFilename}
              onChange={(e) =>
                setNewFilename(e.target.value)
              }
              placeholder="Enter new name"
            />

            <button
              onClick={() => {

                if (editingItem.type === "file") {
                  saveFilename(editingItem.id);
                } else {
                  saveDir(editingItem.id);
                }

              }}
            >
              Save
            </button>

            <button
              onClick={() => {
                setEditingItem(null);
                setNewFilename("");
              }}
            >
              Cancel
            </button>

          </div>

        )}


        {/* Directories */}
        {directoriesList.map(({ name, id }) => (

          <div key={id} className="directory-item">

            <Folder className="folder-icon" />

            <span>{name}</span>

            <Link
              to={`/directory/${id}`}
              className="folder-btn"
            >
              Open
            </Link>

            <button
              className="folder-btn"
              onClick={() =>
                renameFile(name, id, "directory")
              }
            >
              Rename
            </button>

            <button
              className="folder-btn"
              onClick={() => handleDeleteDir(id)}
            >
              Delete
            </button>

          </div>

        ))}


        {/* Files */}
        {filesList.map(({ name, id }) => (

          <div key={id} className="file-item">

            <File className="file-icon" />

            <span>{name}</span>

            <a
              className="file-open"
              href={`${BASE_URL}/file/${id}`}
            >
              Open
            </a>

            <a
              className="file-download"
              href={`${BASE_URL}/file/${id}?action=download`}
            >
              Download
            </a>

            <button
              className="file-button"
              onClick={() =>
                renameFile(name, id, "file")
              }
            >
              Rename
            </button>

            <button
              className="file-button"
              onClick={() => handleDelete(id)}
            >
              Delete
            </button>

          </div>

        ))}


      </div>

    </div>

  );

}

export default DirectoryView;