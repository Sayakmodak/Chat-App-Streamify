import React from "react";
import { LANGUAGE_TO_FLAG } from "../../constants/index.js";
import { Link } from 'react-router-dom';

const FriendCard = ({ friend }) => {
  return (
    <div className="card bg-base-200 hover:shadow-md transition-shadow border-red-400">
      <div className="card-body p-4">
        {/* USER INFO */}
        <div className="flex items-center gap-3 mb-3">
          <div className="avatar size-12">
            <img src={friend.profilePic} alt={friend.fullName} />
          </div>
          <h3 className="font-semibold truncate">{friend.fullName}</h3>
        </div>

        <div className="flex flex-nowrap gap-2 items-center mb-3">
          <span className="badge badge-secondary text-xs badge-sm whitespace-nowrap">
            {getLanguageFlag(friend.nativeLanguage)}
            Native: {friend.nativeLanguage}
          </span>
          <span className="badge badge-outline text-xs badge-sm whitespace-nowrap">
            {getLanguageFlag(friend.learningLanguage)}
            Learning: {friend.learningLanguage}
          </span>
        </div>

        <Link to={`/chat/${friend._id}`} className="btn btn-outline w-full">
          Message
        </Link>
      </div>
    </div>
  );
};

export default FriendCard;

export const getLanguageFlag = (flag) => {
  if (!flag) return null;

  const lowerCaseFlag = flag.toLowerCase();
  const countryCode = LANGUAGE_TO_FLAG[lowerCaseFlag];

  if (countryCode) {
    return (
      <img
        src={`https://flagcdn.com/24x18/${countryCode}.png`}
        alt={`${lowerCaseFlag} flag`}
        className="h-3 mr-1 inline-block"
      />
    );
  }
};
