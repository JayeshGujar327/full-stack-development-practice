package practice;
import org.springframework.context.annotation.*;
public class ProfileDemo {
    record Settings(String mode){}
    @Configuration static class Config {
        @Bean @Profile("dev") Settings dev(){return new Settings("development");}
        @Bean @Profile("!dev") Settings normal(){return new Settings("default");}
    }
    static void show(boolean dev){try(var ctx=new AnnotationConfigApplicationContext()){if(dev)ctx.getEnvironment().setActiveProfiles("dev");ctx.register(Config.class);ctx.refresh();System.out.println(ctx.getBean(Settings.class).mode());}}
    public static void main(String[] args){show(true);show(false);}
}
