# Servidor do ranking. Build a partir da raiz do repositório:
#   docker build -f servidor/Dockerfile -t mentalista-placar .
# Go com suporte de segurança em dia (o 1.24 já não recebe correções)
FROM golang:1.27-alpine AS build
WORKDIR /src
COPY go.mod ./
COPY servidor ./servidor
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /placar ./servidor

# nonroot: o servidor não roda como administrador dentro do contêiner
FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /placar /placar
# só usado sem Upstash (no Render grátis o disco se perde ao reiniciar de qualquer jeito)
ENV PORT=8080 DADOS=/tmp/dados
EXPOSE 8080
ENTRYPOINT ["/placar"]
