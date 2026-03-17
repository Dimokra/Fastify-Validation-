import Fastify from "fastify";
import fastifyView from "@fastify/view";
import fastifyStatic from "@fastify/static";
import pug from "pug";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fastify = Fastify({ logger: true });

fastify.register(fastifyView, {
  engine: { pug },
  root: path.join(__dirname, "views"),
});

fastify.register(fastifyStatic, {
  root: path.join(__dirname, "public"),
});

const carSchema = {
  type: "object",
  required: ["make", "model", "year"],
  properties: {
    make: { type: "string", minLength: 1 },
    model: { type: "string", minLength: 1 },
    year: { type: "integer", minimum: 1886, maximum: new Date().getFullYear() },
    owners: {
      type: "array",
      items: { type: "string", minLength: 1, maxLength: 100 },
    },
  },
  additionalProperties: false,
};

fastify.get("/", (request, reply) => {
  reply.view("index.pug");
});

fastify.post("/cars", { schema: { body: carSchema } }, async (request) => {
  const { make, model, year, owners } = request.body;
  return {
    message: "Автомобиль зарегистрирован",
    car: { make, model, year, owners: owners || [] },
  };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
    console.log("http://localhost:3000");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
