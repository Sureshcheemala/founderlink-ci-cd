package com.founderlink.config_server;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@org.springframework.test.context.ActiveProfiles("native")
@SpringBootTest(properties = {
    "spring.cloud.config.server.git.uri=",
    "spring.cloud.config.server.git.clone-on-start=false",
    "spring.cloud.config.server.native.search-locations=classpath:/test-config"
})
class ConfigServerApplicationTests {

	@Test
	void contextLoads() {
	}

}
