export function POST(request: Request) {
    //const body = await request.json();
    console.log("POST request was successful");
    return Response.json({ 
        message: "POST request was successful",
        hello: "POST request was successful",
    });
  }
  

export function GET(request: Request) {
    //const body = await request.json();
    console.log("GET request was successful");
    return Response.json({ 
        hello: "asfkljasfklj GET request was successful",
    });
  }