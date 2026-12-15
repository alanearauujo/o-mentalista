# Servidor do ranking. Build a partir da raiz do repositório:
#   docker build -f servidor/Dockerfile -t mentalista-placar .
FROM golang:1.24-alpine AS build
WORKDIR /src
COPY go.mod ./
COPY servidor ./servidor
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /placar ./servidor

FROM gcr.io/distroless/static-debian12
COPY --from=build /placar /placar
ENV PORT=8080 DADOS=/dados/placar.json
VOLUME /dados
EXPOSE 8080
ENTRYPOINT ["/placar"]
