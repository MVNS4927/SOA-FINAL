FROM maven:3.9.9-eclipse-temurin-21-alpine AS builder
WORKDIR /workspace
COPY eureka-server/pom.xml eureka-server/pom.xml
COPY eureka-server/src eureka-server/src
RUN mvn -f eureka-server/pom.xml clean package -DskipTests -B

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /workspace/eureka-server/target/*.jar /app/app.jar
ENV JAVA_TOOL_OPTIONS="-Xms96m -Xmx320m -XX:+UseSerialGC -XX:MaxMetaspaceSize=128m"
EXPOSE 8761
ENTRYPOINT ["sh", "-c", "exec java -Dserver.port=${PORT:-8761} -jar /app/app.jar"]
