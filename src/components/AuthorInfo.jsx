import React from "react";
import { User } from "lucide-react";

const AuthorInfo = ({ author, showAvatar = true }) => {
  return (
    <div className="flex items-center space-x-3">
      {showAvatar && <div className="w-10 h-10 rounded-full bg-gray-300 flex justify-center items-center">
        <User className="w-4 h-4 text-gray-600" />
        </div>}
      <div>
        <p className="font-medium" style={{ color: '#2e3346' }}>{author}</p>
      </div>
    </div>
  );
};

export default AuthorInfo