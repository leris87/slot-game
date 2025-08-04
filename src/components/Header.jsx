import React from "react";
import { Button } from "flowbite-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faVolumeUp,
  faVolumeMute,
} from "@fortawesome/free-solid-svg-icons";
import soundService from "../soundService";

function Header({ soundOn, toggleSound, onBack, onVolumeChange }) {
  return (
    <header className="w-full flex justify-between items-center mb-6">
      <Button
        color="light"
        size="sm"
        className="flex items-center"
        onClick={onBack}
      >
        <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
        Back
      </Button>
      <h1 className="text-4xl font-bold drop-shadow-lg select-none">
        Egyptian Treasures Slot Game
      </h1>
      <div className="flex items-center">
        <Button color="light" size="sm" onClick={toggleSound}>
          <FontAwesomeIcon icon={soundOn ? faVolumeUp : faVolumeMute} />
        </Button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          defaultValue={soundService.getVolume()}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="ml-4"
        />
      </div>
    </header>
  );
}

export default Header;
