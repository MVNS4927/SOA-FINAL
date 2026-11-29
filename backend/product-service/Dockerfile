FROM maven:3.9.9-eclipse-temurin-17-alpine AS builder
WORKDIR /workspace
COPY common-library/pom.xml common-library/pom.xml
COPY common-library/src common-library/src
RUN mvn -f common-library/pom.xml clean install -DskipTests -B
COPY product-service/pom.xml product-service/pom.xml
COPY product-service/src product-service/src
RUN mvn -f product-service/pom.xml clean package -DskipTests -B

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=builder /workspace/product-service/target/*.jar /app/app.jar
ENV JAVA_TOOL_OPTIONS="-Xms96m -Xmx320m -XX:+UseSerialGC -XX:MaxMetaspaceSize=128m"
EXPOSE 8083
ENTRYPOINT ["sh", "-c", "if [ -n \"$RENDER_EXTERNAL_HOSTNAME\" ] && [ -z \"$EUREKA_INSTANCE_HOSTNAME\" ]; then export EUREKA_INSTANCE_HOSTNAME=\"$RENDER_EXTERNAL_HOSTNAME\"; fi; exec java -Dserver.port=${PORT:-8083} -jar /app/app.jar"]
