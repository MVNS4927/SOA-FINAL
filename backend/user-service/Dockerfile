FROM maven:3.9.9-eclipse-temurin-17-alpine AS builder
WORKDIR /workspace
COPY user-service/pom.xml user-service/pom.xml
COPY user-service/src user-service/src
RUN mvn -f user-service/pom.xml clean package -DskipTests -B

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=builder /workspace/user-service/target/*.jar /app/app.jar
ENV JAVA_TOOL_OPTIONS="-Xms96m -Xmx320m -XX:+UseSerialGC -XX:MaxMetaspaceSize=128m"
EXPOSE 8081
ENTRYPOINT ["sh", "-c", "if [ -n \"$RENDER_EXTERNAL_HOSTNAME\" ] && [ -z \"$EUREKA_INSTANCE_HOSTNAME\" ]; then export EUREKA_INSTANCE_HOSTNAME=\"$RENDER_EXTERNAL_HOSTNAME\"; fi; exec java -Dserver.port=${PORT:-8081} -jar /app/app.jar"]
