

console.log("Hello via Bun!");

const server = Bun.serve ({
  port: 5123,
  fetch(req) {
    );
  },
});

console.log(`Server running at http://localhost:${server.port}`);
