FROM node:20

WORKDIR /app

# Copy only package.json and package-lock.json
COPY package*.json ./

# Install dependencies inside container
RUN npm install

# Copy rest of your code
COPY . .

EXPOSE 5000

CMD ["node", "index.js"]
