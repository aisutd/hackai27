# RUNNING INSTRUCTIONS

### Regular Development:

```npm run dev```

### Did you update the schema.prisma? 

```npx prisma contract emit```

```npx prisma migration plan --name describe_your_change```

```npx prisma db migrate --yes```


### Clerk is still through webhooks 
forward a port (usually 3000 - where your local host is running) and make it public.

Copy local address (you can use this on your phone over local wifi to test it out as well!), and put that link/api/webhooks/clerk in clerk as an endpoint with subscribed events of user.created, user.deleted, user.updated. Copy the signing secret and add to .env.local. Now you should be able to create or delete a user in your local environment and sync it with clerk and the database. If you're just logging in, no need to set up an endpoint separately.
