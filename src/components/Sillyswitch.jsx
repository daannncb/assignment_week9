"use client";
import * as Switch from "@radix-ui/react-switch";
// I tried to use the radix documentation for this but it's hot garbage: import { Switch } from "radix-ui"; ???????
import "../app/styles/switchStyles.css";

export default function GoofySwitch() {
  return (
    <form>
      <div style={{ display: "flex", alignItems: "center" }}>
        <label
          className="Label"
          htmlFor="silly-switch"
          style={{ paddingRight: 15 }}
        >
          A little switch
        </label>
        <Switch.Root className="SwitchRoot" id="silly-switch">
          <Switch.Thumb className="SwitchThumb" />
        </Switch.Root>
      </div>
    </form>
  );
}
