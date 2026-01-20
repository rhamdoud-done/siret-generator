include .env

publish: bin
	web-ext sign --channel unlisted --api-key ${JWT_ISSUER} --api-secret ${JWT_SECRET} -a bin

bin:
	mkdir bin

clean:
	rm -r bin web-ext-artifacts .amo-upload-uuid || true
