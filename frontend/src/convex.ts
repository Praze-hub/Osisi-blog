// import { ConvexReactClient } from "convex/react";

// export const convex = new ConvexReactClient(
//     process.env.VITE_CONVEX_URL!
// )

import { ConvexReactClient } from "convex/react";

const convex = new ConvexReactClient(process.env.REACT_APP_CONVEX_URL!);

export default convex;