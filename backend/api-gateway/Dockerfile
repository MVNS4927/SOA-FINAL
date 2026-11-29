FROM maven:3.9.9-eclipse-temurin-17-alpine AS builder
WORKDIR /workspace
COPY common-library/pom.xml common-library/pom.xml
COPY common-library/src common-library/src
RUN mvn -f common-library/pom.xml clean install -DskipTests -B
COPY api-gateway/pom.xml api-gateway/pom.xml
COPY api-gateway/src api-gateway/src
RUN mvn -f api-gateway/pom.xml clean package -DskipTests -B

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=builder /workspace/api-gateway/target/*.jar /app/app.jar
ENV JAVA_TOOL_OPTIONS="-Xms96m -Xmx320m -XX:+UseSerialGC -XX:MaxMetaspaceSize=128m"
EXPOSE 8080
ENTRYPOINT ["sh", "-c", "if [ -n \"$RENDER_EXTERNAL_HOSTNAME\" ] && [ -z \"$EUREKA_INSTANCE_HOSTNAME\" ]; then export EUREKA_INSTANCE_HOSTNAME=\"$RENDER_EXTERNAL_HOSTNAME\"; fi; exec java -Dserver.port=${PORT:-8080} -jar /app/app.jar"]
