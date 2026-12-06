# RUNNING INSTRUCTIONS

### Regular Development:

```npm run dev```

### Did you update the schema.prisma? 

```npx prisma contract emit```

```npx prisma migration plan --name describe_your_change```

```npx prisma db migrate --yes```


### Clerk is through upsert method now 
No need for webhooks (we'll add it just in case, but otherwise, it's through upserts)
