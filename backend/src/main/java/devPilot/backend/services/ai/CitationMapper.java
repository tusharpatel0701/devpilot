// package devPilot.backend.services.ai;

// import java.util.List;
// import java.util.Map;

// import org.springframework.ai.document.Document;
// import org.springframework.stereotype.Component;

// import com.fasterxml.jackson.core.JsonProcessingException;
// import com.fasterxml.jackson.databind.ObjectMapper;

// import devPilot.backend.dto.CitationDto;

// import lombok.RequiredArgsConstructor;

// @Component
// @RequiredArgsConstructor
// public class CitationMapper {

//     private final ObjectMapper jsonMapper;

//     public CitationDto fromDocument(Document document) {

//         Map<String, Object> meta = document.getMetadata();

//         return new CitationDto(
//                 stringVal(meta.get("filePath")),
//                 intVal(meta.get("startLine")),
//                 intVal(meta.get("endLine")),
//                 stringVal(meta.get("language"))
//         );
//     }

//     public String toJson(List<CitationDto> citations) {

//         try {
//             return jsonMapper.writeValueAsString(citations);
//         } catch (JsonProcessingException e) {
//             return "[]";
//         }
//     }

//     public List<CitationDto> fromJson(String json) {

//         try {
//             return jsonMapper.readValue(
//                     json,
//                     jsonMapper.getTypeFactory()
//                             .constructCollectionType(List.class, CitationDto.class)
//             );
//         } catch (JsonProcessingException e) {
//             return List.of();
//         }
//     }

//     private String stringVal(Object value) {
//         return value == null ? "" : value.toString();
//     }

//     private int intVal(Object value) {

//         if (value instanceof Number number) {
//             return number.intValue();
//         }

//         if (value == null) {
//             return 0;
//         }

//         try {
//             return Integer.parseInt(value.toString());
//         } catch (NumberFormatException e) {
//             return 0;
//         }
//     }
// }

package devPilot.backend.services.ai;

import java.util.Collections;
import java.util.List;
import java.util.Map;

import org.springframework.ai.document.Document;
import org.springframework.stereotype.Component;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import devPilot.backend.dto.CitationDto;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class CitationMapper {

    private final ObjectMapper objectMapper;

    // Convert PGVector Document into CitationDto
    public CitationDto fromDocument(Document document) {

        Map<String, Object> metadata = document.getMetadata();

        String filePath = getString(metadata, "filePath", "unknown");
        String language = getString(metadata, "language", null);

        Integer startLine = getInteger(metadata, "startLine");
        Integer endLine = getInteger(metadata, "endLine");

        return new CitationDto(
                filePath,
                startLine,
                endLine,
                language
        );
    }

    // Convert JSON string into citations
    public List<CitationDto> fromJson(String json) {

        if (json == null || json.isBlank()) {
            return Collections.emptyList();
        }

        try {
            return objectMapper.readValue(
                    json,
                    new TypeReference<List<CitationDto>>() {}
            );
        } catch (Exception e) {
            throw new IllegalArgumentException(
                    "Failed to parse citations JSON", e
            );
        }
    }

    // Convert citations into JSON
    public String toJson(List<CitationDto> citations) {

        if (citations == null || citations.isEmpty()) {
            return "[]";
        }

        try {
            return objectMapper.writeValueAsString(citations);
        } catch (Exception e) {
            throw new IllegalArgumentException(
                    "Failed to convert citations to JSON", e
            );
        }
    }

    private String getString(
            Map<String, Object> metadata,
            String key,
            String defaultValue
    ) {
        Object value = metadata.get(key);

        return value == null ? defaultValue : value.toString();
    }

    private Integer getInteger(
            Map<String, Object> metadata,
            String key
    ) {
        Object value = metadata.get(key);

        if (value == null) {
            return null;
        }

        if (value instanceof Number number) {
            return number.intValue();
        }

        try {
            return Integer.parseInt(value.toString());
        } catch (NumberFormatException e) {
            return null;
        }
    }
}