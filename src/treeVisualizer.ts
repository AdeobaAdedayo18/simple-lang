// import { Expr } from "./Expr";

// export const visualize = (expression: Expr) => {
//   if (expression.type === "Binary") {
//     // console.log("                        |                        ");
//     // console.log("                        |                        ");
//     // console.log("                        |                        ");
//     // console.log("                        |                        ");
//     // console.log("                        |                        ");
//     console.log("            " + expression.operator.type + "           ");
//     if (expression.left.type === "Binary") {
//       visualize(expression.left);
//     } else {
//       console.log("   ---------");
//       console.log("   |         ");
//       console.log("   |         ");
//       console.log("   |         ");
//       console.log("    "+ expression.left.value);
      
//     }

//     if (expression.right.type === "Binary") {
//       visualize(expression.right);
//     } else {
//       console.log("   ---------");
//       console.log("            |");
//       console.log("            |");
//       console.log("            |");
//       console.log("             "+ expression.right.value);
      
//     }
//   }
// };
