# --- ETAPA DE COMPILACIÓN ---
FROM node:22-slim AS builder

WORKDIR /usr/src/app

# pnpm cambia a la versión declarada en package.json "packageManager" descargando
# el binario @pnpm/exe, que necesita libatomic (no incluido en node:22-slim)
RUN apt-get update \
    && apt-get install -y --no-install-recommends libatomic1 \
    && rm -rf /var/lib/apt/lists/*

# Instalar pnpm globalmente
RUN npm install -g pnpm

# Copiar metadatos de dependencias
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Instalar todas las dependencias
RUN pnpm install

# Copiar el código fuente y las configuraciones
COPY . .

# Variables de compilación inyectadas por Docker (NextJS las inyecta en el cliente)
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_TRUSTLESS_WORK_API_URL
ARG NEXT_PUBLIC_TRUSTLESS_WORK_API_KEY
ARG NEXT_PUBLIC_USDC_ISSUER
ARG NEXT_PUBLIC_STELLAR_NETWORK
ARG NEXT_PUBLIC_KYC_ENABLED=false

ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_TRUSTLESS_WORK_API_URL=$NEXT_PUBLIC_TRUSTLESS_WORK_API_URL
ENV NEXT_PUBLIC_TRUSTLESS_WORK_API_KEY=$NEXT_PUBLIC_TRUSTLESS_WORK_API_KEY
ENV NEXT_PUBLIC_USDC_ISSUER=$NEXT_PUBLIC_USDC_ISSUER
ENV NEXT_PUBLIC_STELLAR_NETWORK=$NEXT_PUBLIC_STELLAR_NETWORK
ENV NEXT_PUBLIC_KYC_ENABLED=$NEXT_PUBLIC_KYC_ENABLED

# Compilar NextJS para producción
RUN pnpm run build

# --- ETAPA DE PRODUCCIÓN ---
FROM node:22-slim AS runner

WORKDIR /usr/src/app

ENV NODE_ENV=production

# Mismo motivo que en la etapa builder: @pnpm/exe necesita libatomic
RUN apt-get update \
    && apt-get install -y --no-install-recommends libatomic1 \
    && rm -rf /var/lib/apt/lists/*

# Instalar pnpm globalmente
RUN npm install -g pnpm

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Instalar solo dependencias de producción más TypeScript (necesario para next.config.ts)
RUN pnpm install --prod && pnpm add typescript

# Copiar el build compilado (.next estático y de servidor)
COPY --from=builder /usr/src/app/.next ./.next
COPY --from=builder /usr/src/app/public ./public
COPY --from=builder /usr/src/app/next.config.ts ./next.config.ts

# Cloud Run inyecta el puerto 8080 automáticamente
EXPOSE 8080
ENV PORT=8080

CMD ["pnpm", "run", "start"]
