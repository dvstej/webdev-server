
import type { Express, Request, Response } from "express";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
  description?: string;
};

let todos: Todo[] = [
  { id: 1, title: "Task 1", completed: false },
  { id: 2, title: "Task 2", completed: true },
  { id: 3, title: "Task 3", completed: false },
  { id: 4, title: "Task 4", completed: true },
];

export default function WorkingWithRemoteArrays(app: Express) {
  const getTodos = (req: Request, res: Response) => {
    const { completed } = req.query;

    if (completed !== undefined) {
      const completedBool = completed === "true";
      res.json(todos.filter((t) => t.completed === completedBool));
      return;
    }

    res.json(todos);
  };

  const getTodoById = (req: Request, res: Response) => {
    const { id } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id as string));
    if (!todo) { res.status(404).json({message:"Todo not found"}); return; }
    res.json(todo);
  };

  const createNewTodo = (req: Request, res: Response) => {
    const newTodo: Todo = {
      id: new Date().getTime(),
      title: "New Task",
      completed: false,
    };

    todos.push(newTodo);
    res.json(todos);
  };

  const removeTodo = (req: Request, res: Response) => {
    const { id } = req.params;

    const todoIndex = todos.findIndex(
      (t) => t.id === parseInt(id as string)
    );

    if (todoIndex === -1) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    todos.splice(todoIndex, 1);
    res.json(todos);
  };

  const updateTodoTitle = (req: Request, res: Response) => {
    const { id, title } = req.params;

    const todo = todos.find(
      (t) => t.id === parseInt(id as string)
    );

    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    todo.title = title as string;
    res.json(todos);
  };

  const updateTodoCompleted = (req: Request, res: Response) => {
    const { id, completed } = req.params;

    const todo = todos.find(
      (t) => t.id === parseInt(id as string)
    );

    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    todo.completed = completed === "true";
    res.json(todos);
  };

  const updateTodoDescription = (req: Request, res: Response) => {
    const { id, description } = req.params;

    const todo = todos.find(
      (t) => t.id === parseInt(id as string)
    );

    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    todo.description = description as string;
    res.json(todos);
  };

  app.post("/lab5/todos", (req,res)=>{const todo={...req.body,id:Date.now(),title:req.body.title||"New Task",completed:!!req.body.completed};todos.push(todo);res.json(todo);});
  app.delete("/lab5/todos/:id", (req,res)=>{const i=todos.findIndex(t=>t.id===Number(req.params.id));if(i<0){res.status(404).json({message:"Todo not found"});return;}todos.splice(i,1);res.sendStatus(204);});
  app.put("/lab5/todos/:id", (req,res)=>{const t=todos.find(t=>t.id===Number(req.params.id));if(!t){res.sendStatus(404);return;}Object.assign(t,req.body,{id:t.id});res.json(t);});
  // Routes
  app.get("/lab5/todos", getTodos);
  app.get("/lab5/todos/create", createNewTodo);
  app.get("/lab5/todos/:id/delete", removeTodo);
  app.get("/lab5/todos/:id/title/:title", updateTodoTitle);
  app.get("/lab5/todos/:id/completed/:completed", updateTodoCompleted);
  app.get("/lab5/todos/:id/description/:description", updateTodoDescription);
  app.get("/lab5/todos/:id", getTodoById);
}
