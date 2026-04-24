# Build stage
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copy csproj and restore dependencies
COPY ["Zentrix-CRM/Zentrix-CRM.csproj", "Zentrix-CRM/"]
RUN dotnet restore "Zentrix-CRM/Zentrix-CRM.csproj"

# Copy everything else and build
COPY . .
WORKDIR "/src/Zentrix-CRM"
RUN dotnet build "Zentrix-CRM.csproj" -c Release -o /app/build

# Publish stage
FROM build AS publish
RUN dotnet publish "Zentrix-CRM.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
EXPOSE 8080
EXPOSE 8081

# Copy published app
COPY --from=publish /app/publish .

# Set environment variables
ENV ASPNETCORE_URLS=http://+:8080
ENV ASPNETCORE_ENVIRONMENT=Production

ENTRYPOINT ["dotnet", "Zentrix-CRM.dll"]
