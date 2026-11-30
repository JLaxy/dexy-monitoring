from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    deye_host: str
    deye_port: int = 8899
    deye_serial: int
    deye_slave_id: int = 1
    deye_timeout: int = 10

    poll_interval: float = 5

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )

    app_port: int
    app_root_path: str = ""


settings = Settings()