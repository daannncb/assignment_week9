"use client";
import * as Switch from "@radix-ui/react-switch";
// I tried to use the radix documentation for this but it's hot garbage: import { Switch } from "radix-ui"; ???????
import "../app/styles/switchStyles.css";
import { useState, useEffect } from "react";

// const ThemeSwitch = () => (
//   <form>
//     <div style={{ display: "flex", alignItems: "center" }}>
//       <label
//         className="Label"
//         htmlFor="theme-switch"
//         style={{ paddingRight: 15 }}
//       >
//         Switch Theme
//       </label>
//       <Switch.Root className="SwitchRoot" id="theme-switch">
//         <Switch.Thumb className="SwitchThumb" />
//       </Switch.Root>
//     </div>
//   </form>
// );

// export default ThemeSwitch;

//rewrite this logic to contain state of theme, and the logic to write state to localStorage on update

export default function ThemeSwitch() {
  const [theme, setTheme] = useState("dark");

  //check local storage on site load
  //use effect to check storage? could cause re-rendering issues on toggle
  //look up how to do this
}
