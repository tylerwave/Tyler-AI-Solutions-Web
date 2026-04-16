import { Router, type IRouter } from "express";
import healthRouter from "./health";
import bookCallRouter from "./book-call";

const router: IRouter = Router();

router.use(healthRouter);
router.use(bookCallRouter);

export default router;
