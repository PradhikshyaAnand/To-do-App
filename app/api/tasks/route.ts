type Task = {
  id: number;
  text: string;
  done: boolean;
};

let tasks: Task[] = [];

// GET all tasks
export async function GET() {
  return Response.json(tasks);
}

// ADD task
export async function POST(req: Request) {
  const body = await req.json();

  const newTask: Task = {
    id: Date.now(),
    text: body.text,
    done: false,
  };

  tasks.push(newTask);
  return Response.json(newTask);
}

// TOGGLE done
export async function PUT(req: Request) {
  const body = await req.json();

  tasks = tasks.map((t) =>
    t.id === body.id ? { ...t, done: body.done } : t
  );

  return Response.json({ success: true });
}

// DELETE task
export async function DELETE(req: Request) {
  const body = await req.json();

  tasks = tasks.filter((t) => t.id !== body.id);
  return Response.json({ success: true });
}
