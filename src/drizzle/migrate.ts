import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { client } from "@/drizzle/db";

async function main() {
    try{
        await migrate(drizzle(client), {
            migrationsFolder: "./src/drizzle/migrations",
        });
    
        await client.end();
    } catch(e){
        console.log('Error during migration: ',e);
        process.exit(1);
    }
}

main();