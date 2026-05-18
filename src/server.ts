import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

const teams = [
  { id: 1, name: "Elmore Chaos Crew", world: "Elmore Junior High" },
  { id: 2, name: "Watterson Racers", world: "Watterson House" },
  { id: 3, name: "Banana Joe Speed Team", world: "Elmore Streets" },
  { id: 4, name: "Darwin Drift Squad", world: "Elmore Pool" },
  { id: 5, name: "Anais Velocity", world: "Rainbow Factory" },
];

const drivers = [
  { id: 1, name: "Gumball", team: "Watterson Racers" },
  { id: 2, name: "Darwin", team: "Darwin Drift Squad" },
  { id: 3, name: "Anais", team: "Anais Velocity" },
];

server.get("/", async () => {
  return { message: "Gumball Kart API running!" };
});

server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>(
  "/drivers/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      response.type("application/json").code(404);
      return { message: "Character Not Found" };
    }

    response.type("application/json").code(200);
    return { driver };
  }
);

server.listen({ port: 3333 }, () => {
  console.log("GUMBALL SERVER INIT");
});