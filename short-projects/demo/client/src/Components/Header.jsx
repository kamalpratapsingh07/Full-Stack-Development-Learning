import "./Header.css";
import { FolderPlus, Upload, UserRound } from "lucide-react";

const Header = ({ onCreateFolder, onUpload }) => {

    return (
        <div className="header-container">

            <header className="main-header">

                <h1>My Drive</h1>

                <div className="header-actions">

                    <button onClick={onCreateFolder}>
                        <FolderPlus />
                    </button>

                    <button onClick={onUpload}>
                        <Upload />
                    </button>

                    <button>
                        <UserRound />
                    </button>

                </div>

            </header>

        </div>
    );
};

export default Header;