import ConnectionStatus from "./Connection";
import Lab6Todos from "./Todos";
import Users from "../../(kambaz)/account/users/page";

export default function Lab6() {
  return (
    <div id="wd-lab6">
      <h2>Lab 6</h2>
      <ConnectionStatus />
      <Lab6Todos />
      <Users />
    </div>
  );
}
