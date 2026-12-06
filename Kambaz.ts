import type {Express} from "express";
import Users from "./Kambaz/Users/routes";
import Courses from "./Kambaz/Courses/routes";
import Modules from "./Kambaz/Modules/routes";
import Assignments from "./Kambaz/Assignments/routes";
import Enrollments from "./Kambaz/Enrollments/routes";
export default function Kambaz(app:Express){Users(app);Courses(app);Modules(app);Assignments(app);Enrollments(app);}
