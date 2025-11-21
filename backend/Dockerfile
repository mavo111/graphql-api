# Imagen base de Node
FROM node:18

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiamos los archivos de dependencias
COPY package*.json ./

# Instalamos dependencias
RUN npm install

# Copiamos el resto del código
COPY . .

# Exponemos el puerto donde escucha el backend
EXPOSE 4000

# Comando para arrancar la app en producción
CMD ["npm", "start"]