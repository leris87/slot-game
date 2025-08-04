import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAnkh,
  faGem,
  faFeatherAlt,
  faYinYang,
  faAnchor,
  faYenSign,
  faBox, // Add faBox for bonus game
} from "@fortawesome/free-solid-svg-icons";

const symbolMap = {
  ankh: faAnkh,
  gem: faGem,
  feather: faFeatherAlt,
  yin_yang: faYinYang,
  anchor: faAnchor,
  yen_sign: faYenSign,
  box: faBox, // Map "box" to faBox
};

function Symbol({ name, size = "3x" }) {
  const icon = symbolMap[name];

  if (!icon) {
    return <span>?</span>;
  }

  return <FontAwesomeIcon icon={icon} size={size} />;
}

export default Symbol;
